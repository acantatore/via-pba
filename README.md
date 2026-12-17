# Vía · Simulacro PBA
[Usar la aplicación](https://acantatore.github.io/via-pba/)

PWA independiente para preparar la primera licencia B1 en la provincia de Buenos Aires. Incluye seis lecciones, señales ilustradas, práctica con corrección, repaso de errores, historial y listas por municipio para PBA general, Avellaneda y Lanús.

## Alcance y fuentes
Revisión del 16 de diciembre de 2026. Las 85 preguntas son adaptaciones y casos propios. Cada simulacro mezcla 40 preguntas con opciones aleatorias y 5 eliminatorias seleccionadas con fines educativos. Se aprueba con 30 o más aciertos y todas las eliminatorias correctas en hasta dos horas. Las respuestas en blanco se computan como errores. La sede puede usar otros enunciados, incluir desarrollo o aplicar modalidades distintas. Las listas locales orientan sobre trámites y no cambian la nota.

- [Licencias, manual y cuestionario de PBA](https://www.gba.gob.ar/seguridadvial/licencias_de_conducir)
- [Manual de tramitación](https://www.gba.gob.ar/static/seguridadvial/docs/manual_tramitacion.pdf)
- [Ley 24.449 actualizada](https://www.argentina.gob.ar/normativa/nacional/818/actualizacion)
- [Alcohol Cero en PBA](https://normas.gba.gob.ar/documentos/7NZ8XKFk.html)
- [Reglamentación provincial](https://normas.gba.gob.ar/documentos/B3yPzhj0.html)
- [Avellaneda](https://www.mda.gob.ar/tramites/licencia-de-conducir/como-obtener-la-licencia-particular/)
- [Lanús](https://tramitesweb.lanus.gob.ar/tramites/183/licencia-de-conducir-principiantes)

## Instalar
En Chrome para Android, menú → Agregar a pantalla principal → Instalar. En Safari para iOS, Compartir → Agregar a inicio. Esperá a que aparezca “Lista sin conexión”. Los enlaces oficiales requieren internet. Los avances se guardan en este navegador, sin cuenta ni sincronización. Borrar los datos del sitio borra el progreso.

## Desarrollo
Desde la raíz ejecutá `python -m http.server 8000 --bind 127.0.0.1` y abrí http://127.0.0.1:8000/. No hay dependencias de ejecución. Pages publica main desde la raíz. Actualizá la versión de caché en sw.js en cada cambio. Los ID dependen del orden del banco, por lo que al reordenarlo hay que migrar los datos o cambiar la clave de almacenamiento. Revisá las normas y los portales municipales antes de publicar cambios.
