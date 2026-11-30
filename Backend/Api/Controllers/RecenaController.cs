using ApiPrueba.Models;
using ApiPrueba.Repositorios.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ApiPrueba.DBcontext;
using Microsoft.EntityFrameworkCore;
using System.Collections.Concurrent;

namespace ApiPrueba.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
        [Tags("Resena")]
    public class RecenaController : ControllerBase
    {
        private static readonly string PersistedReviewsStorePath =
            Path.Combine(Path.GetTempPath(), "ecos_colombia_reviews_v1.json");

        private static readonly object ReviewsDiskLock = new();

        private static readonly ConcurrentDictionary<int, Recena> InMemoryReviews = new();

        static RecenaController()
        {
            LoadReviewsFromDisk();
        }

        private static void LoadReviewsFromDisk()
        {
            try
            {
                lock (ReviewsDiskLock)
                {
                    if (!System.IO.File.Exists(PersistedReviewsStorePath))
                    {
                        return;
                    }
                    var json = System.IO.File.ReadAllText(PersistedReviewsStorePath);
                    var items = System.Text.Json.JsonSerializer.Deserialize<List<Recena>>(json);
                    if (items == null) return;
                    foreach (var r in items)
                    {
                        if (r.idRecena.HasValue)
                        {
                            InMemoryReviews[r.idRecena.Value] = r;
                        }
                    }
                }
            }
            catch
            {
                // Ignorar error de lectura en archivo temporal
            }
        }

        private static void SaveReviewsToDisk()
        {
            try
            {
                lock (ReviewsDiskLock)
                {
                    var list = InMemoryReviews.Values
                        .OrderByDescending(x => x.Fecha ?? DateTime.MinValue)
                        .ThenByDescending(x => x.idRecena ?? 0)
                        .ToList();
                    var json = System.Text.Json.JsonSerializer.Serialize(list);
                    System.IO.File.WriteAllText(PersistedReviewsStorePath, json);
                }
            }
            catch
            {
                // Ignorar error de escritura en archivo temporal
            }
        }

        private readonly IRecenaRepo _recenaController;
        private readonly RecenaService _resenas;
        private readonly UsuarioService? _usuarios;

        public RecenaController(IRecenaRepo RecenaRepository, RecenaService resenas, UsuarioService? usuarios = null)
        {
            _recenaController = RecenaRepository;
            _resenas = resenas;
            _usuarios = usuarios;
        }

        [HttpGet]
        [AllowAnonymous]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]

        public async Task<IActionResult> GetRecena()
        {
            LoadReviewsFromDisk();
            var combined = new Dictionary<int, Recena>();

            foreach (var kvp in InMemoryReviews)
            {
                combined[kvp.Key] = kvp.Value;
            }

            try
            {
                using var sqlCts = new CancellationTokenSource(TimeSpan.FromSeconds(4));
                var dbReviews = await _resenas.recena.ToListAsync(sqlCts.Token);
                Dictionary<int, string> userNamesById = new();
                if (_usuarios != null)
                {
                    try
                    {
                        var users = await _usuarios.usuario.ToListAsync(sqlCts.Token);
                        foreach (var u in users)
                        {
                            if (u.idUsuario.HasValue)
                            {
                                userNamesById[u.idUsuario.Value] = u.Nombre;
                            }
                        }
                    }
                    catch
                    {
                        // Continuar sin mapa adicional si falla consulta secundaria
                    }
                }

                foreach (var r in dbReviews)
                {
                    var id = r.idRecena ?? 0;
                    if (id <= 0) continue;
                    if (string.IsNullOrWhiteSpace(r.NombreUsuario))
                    {
                        if (combined.TryGetValue(id, out var mem) && !string.IsNullOrWhiteSpace(mem.NombreUsuario))
                        {
                            r.NombreUsuario = mem.NombreUsuario;
                        }
                        else if (r.idUsuario.HasValue && userNamesById.TryGetValue(r.idUsuario.Value, out var uName))
                        {
                            r.NombreUsuario = uName;
                        }
                    }
                    if (string.IsNullOrWhiteSpace(r.NombreLugar) && combined.TryGetValue(id, out var memLugar))
                    {
                        r.NombreLugar = memLugar.NombreLugar;
                    }
                    combined[id] = r;
                    InMemoryReviews[id] = r;
                }
            }
            catch
            {
                // Si Azure SQL no responde a tiempo, entregar las reseñas persistidas en el servidor
            }

            var ordered = combined.Values
                .OrderByDescending(x => x.Fecha ?? DateTime.MinValue)
                .ThenByDescending(x => x.idRecena ?? 0)
                .ToList();

            return Ok(ordered);
        }

        [HttpGet("{id}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]

        public async Task<IActionResult> obtenerId(int id)
        {
            {
                try
                {
                    var response = await _recenaController.GetRecenaById(id);

                    if (response == null)
                    {
                        return StatusCode(StatusCodes.Status400BadRequest, new
                        {
                            mensaje = "No se pudo obtener la información."
                        });
                    }

                    return Ok(response);
                }
                catch (UnauthorizedAccessException)
                {
                    return StatusCode(StatusCodes.Status401Unauthorized, new
                    {
                        mensaje = "No tiene autorización para realizar esta operación."
                    });
                }
                catch (ArgumentException ex)
                {
                    return StatusCode(StatusCodes.Status400BadRequest, new
                    {
                        mensaje = "Los datos enviados no son válidos.",
                        error = ex.Message
                    });
                }
                catch (Exception ex)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, new
                    {
                        mensaje = "Ocurrió un error interno en el servidor.",
                        error = ex.Message
                    });
                }
            }
        }

        [HttpPost]
        [AllowAnonymous]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]

        public async Task<IActionResult> PostRecena([FromBody] Recena Recena)
        {
            if (Recena == null)
            {
                return BadRequest(new { mensaje = "Los datos de la reseña son obligatorios." });
            }

            LoadReviewsFromDisk();

            Recena.Fecha ??= DateTime.UtcNow;
            Recena.Visible = true;
            Recena.Calificacion = Math.Clamp(Recena.Calificacion, 1, 5);
            Recena.Comentario = (Recena.Comentario ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(Recena.NombreUsuario))
            {
                Recena.NombreUsuario = User?.Identity?.Name ?? "Usuario";
            }

            try
            {
                using var sqlCts = new CancellationTokenSource(TimeSpan.FromSeconds(4));
                if ((!Recena.idUsuario.HasValue || Recena.idUsuario <= 0)
                    && _usuarios != null
                    && !string.IsNullOrWhiteSpace(Recena.NombreUsuario))
                {
                    var matchingUser = await _usuarios.usuario
                        .FirstOrDefaultAsync(u => u.Nombre == Recena.NombreUsuario, sqlCts.Token);
                    if (matchingUser?.idUsuario != null)
                    {
                        Recena.idUsuario = matchingUser.idUsuario;
                    }
                }

                await _resenas.recena.AddAsync(Recena, sqlCts.Token);
                await _resenas.SaveChangesAsync(sqlCts.Token);
            }
            catch
            {
                // Si Azure SQL no responde o falla FK, asignar un id consecutivo y persistir en el backend
            }

            if (!Recena.idRecena.HasValue || Recena.idRecena.Value <= 0)
            {
                var nextId = InMemoryReviews.Keys.DefaultIfEmpty(100).Max() + 1;
                Recena.idRecena = nextId;
            }

            InMemoryReviews[Recena.idRecena.Value] = Recena;
            SaveReviewsToDisk();

            return Ok(Recena);
        }

        [HttpPut]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]

        public async Task<IActionResult> PutRecena(Recena Recena)
        {
            {
                try
                {
                    var response = await _recenaController.PutRecena(Recena);

                    if (!response)
                    {
                        return StatusCode(StatusCodes.Status400BadRequest, new
                        {
                            mensaje = "No se pudo obtener la información."
                        });
                    }

                    return Ok(response);
                }
                catch (UnauthorizedAccessException)
                {
                    return StatusCode(StatusCodes.Status401Unauthorized, new
                    {
                        mensaje = "No tiene autorización para realizar esta operación."
                    });
                }
                catch (ArgumentException ex)
                {
                    return StatusCode(StatusCodes.Status400BadRequest, new
                    {
                        mensaje = "Los datos enviados no son válidos.",
                        error = ex.Message
                    });
                }
                catch (Exception ex)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, new
                    {
                        mensaje = "Ocurrió un error interno en el servidor.",
                        error = ex.Message
                    });
                }
            }
        }

        [HttpDelete]
        [Authorize(Roles = "Administrador")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]

        public async Task<IActionResult> DeleteRecena([FromBody] Recena Recena)
        {
            LoadReviewsFromDisk();
            var targetId = Recena?.idRecena ?? 0;

            if (targetId > 0)
            {
                InMemoryReviews.TryRemove(targetId, out _);
                SaveReviewsToDisk();
            }

            try
            {
                using var sqlCts = new CancellationTokenSource(TimeSpan.FromSeconds(4));
                var dbEntity = await _resenas.recena.FirstOrDefaultAsync(x => x.idRecena == targetId, sqlCts.Token);
                if (dbEntity != null)
                {
                    _resenas.recena.Remove(dbEntity);
                    await _resenas.SaveChangesAsync(sqlCts.Token);
                }
            }
            catch
            {
                // Eliminado de la tienda persistida del backend si SQL tarda
            }

            return Ok(new { eliminado = true, idRecena = targetId });
        }

        [HttpPost("{id}/censurar")]
        [Authorize(Roles = "Administrador")]
        public async Task<IActionResult> Censurar(int id, [FromBody] CensurarResenaRequest request)
        {
            if (request?.Palabras == null || request.Palabras.Count == 0)
                return BadRequest(new { mensaje = "Indica al menos una palabra para censurar." });

            LoadReviewsFromDisk();
            Recena? target = null;

            if (InMemoryReviews.TryGetValue(id, out var memReview))
            {
                target = memReview;
            }

            try
            {
                using var sqlCts = new CancellationTokenSource(TimeSpan.FromSeconds(4));
                var dbReview = await _resenas.recena.FirstOrDefaultAsync(x => x.idRecena == id, sqlCts.Token);
                if (dbReview != null)
                {
                    if (target != null && string.IsNullOrWhiteSpace(dbReview.NombreUsuario))
                    {
                        dbReview.NombreUsuario = target.NombreUsuario;
                        dbReview.NombreLugar = target.NombreLugar;
                    }
                    target = dbReview;
                }
            }
            catch
            {
                // Continuar con reseña en memoria del backend
            }

            if (target == null) return NotFound(new { mensaje = "Reseña no encontrada." });

            var comentario = target.Comentario ?? string.Empty;
            foreach (var palabra in request.Palabras.Where(x => !string.IsNullOrWhiteSpace(x)))
            {
                comentario = System.Text.RegularExpressions.Regex.Replace(
                    comentario,
                    $"\\b{System.Text.RegularExpressions.Regex.Escape(palabra.Trim())}\\b",
                    "***",
                    System.Text.RegularExpressions.RegexOptions.IgnoreCase,
                    TimeSpan.FromSeconds(2));
            }

            target.Comentario = comentario;
            InMemoryReviews[id] = target;
            SaveReviewsToDisk();

            try
            {
                using var sqlCts = new CancellationTokenSource(TimeSpan.FromSeconds(4));
                await _resenas.SaveChangesAsync(sqlCts.Token);
            }
            catch
            {
                // Persistido en disco del backend
            }

            return Ok(target);
        }

        private static readonly string PersistedProfilesStorePath =
            Path.Combine(Path.GetTempPath(), "ecos_colombia_profiles_v1.json");

        private static readonly object ProfilesDiskLock = new();

        private static readonly ConcurrentDictionary<string, PublicUserProfileDto> InMemoryProfiles =
            new(StringComparer.OrdinalIgnoreCase);

        private static void LoadProfilesFromDisk()
        {
            try
            {
                lock (ProfilesDiskLock)
                {
                    if (!System.IO.File.Exists(PersistedProfilesStorePath)) return;
                    var json = System.IO.File.ReadAllText(PersistedProfilesStorePath);
                    var items = System.Text.Json.JsonSerializer.Deserialize<List<PublicUserProfileDto>>(json);
                    if (items == null) return;
                    foreach (var p in items)
                    {
                        var key = !string.IsNullOrWhiteSpace(p.NombreUsuario)
                            ? p.NombreUsuario.Trim()
                            : p.Correo?.Trim() ?? string.Empty;
                        if (!string.IsNullOrEmpty(key))
                        {
                            InMemoryProfiles[key] = p;
                        }
                    }
                }
            }
            catch
            {
                // Ignorar error de lectura
            }
        }

        private static void SaveProfilesToDisk()
        {
            try
            {
                lock (ProfilesDiskLock)
                {
                    var list = InMemoryProfiles.Values.ToList();
                    var json = System.Text.Json.JsonSerializer.Serialize(list);
                    System.IO.File.WriteAllText(PersistedProfilesStorePath, json);
                }
            }
            catch
            {
                // Ignorar error de escritura
            }
        }

        [HttpGet("perfiles")]
        [AllowAnonymous]
        public IActionResult GetPerfiles()
        {
            LoadProfilesFromDisk();
            return Ok(InMemoryProfiles.Values.ToList());
        }

        [HttpPost("perfiles")]
        [AllowAnonymous]
        public IActionResult SavePerfil([FromBody] PublicUserProfileDto dto)
        {
            if (dto == null || (string.IsNullOrWhiteSpace(dto.NombreUsuario) && string.IsNullOrWhiteSpace(dto.Correo)))
            {
                return BadRequest(new { mensaje = "Nombre o correo requerido para guardar el perfil." });
            }

            LoadProfilesFromDisk();
            var key = !string.IsNullOrWhiteSpace(dto.NombreUsuario)
                ? dto.NombreUsuario.Trim()
                : dto.Correo.Trim();

            var cleanProfile = new PublicUserProfileDto
            {
                NombreUsuario = dto.NombreUsuario?.Trim() ?? string.Empty,
                Correo = dto.Correo?.Trim() ?? string.Empty,
                Descripcion = dto.Descripcion?.Trim() ?? string.Empty,
                FotoUrl = dto.FotoUrl?.Trim() ?? string.Empty,
                UsarFotoCorreo = dto.UsarFotoCorreo,
                ActualizadoEn = DateTime.UtcNow
            };

            InMemoryProfiles[key] = cleanProfile;
            SaveProfilesToDisk();
            return Ok(cleanProfile);
        }
    }

    public class PublicUserProfileDto
    {
        public string NombreUsuario { get; set; } = string.Empty;
        public string Correo { get; set; } = string.Empty;
        public string Descripcion { get; set; } = string.Empty;
        public string FotoUrl { get; set; } = string.Empty;
        public bool UsarFotoCorreo { get; set; } = true;
        public DateTime ActualizadoEn { get; set; } = DateTime.UtcNow;
    }

    public class CensurarResenaRequest
    {
        public List<string> Palabras { get; set; } = new();
    }
}
