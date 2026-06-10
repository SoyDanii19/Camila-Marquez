# 📸 Carpeta de Imágenes

## Cómo agregar tus fotos

1. **Coloca tus fotos** en esta carpeta (`img/`)
2. **Nómbralas** como `foto1.jpg`, `foto2.jpg`, etc. (o usa los nombres que prefieras)
3. **Abre** el archivo `models/dataModel.js`
4. **Busca** la sección `galeriaData` (configuración de la galería)
5. **Actualiza** cada entrada:
   - Cambia `src` al nombre correcto de tu archivo (ej: `'img/mi-foto.jpg'`)
   - Cambia `esPlaceholder` de `true` a `false`
   - Personaliza el `caption` con un texto significativo

### Ejemplo:

```javascript
// ANTES (placeholder):
{
    id: 1,
    src: 'img/foto1.jpg',
    caption: 'Nuestro primer momento juntos',
    esPlaceholder: true   // ← Muestra un placeholder
}

// DESPUÉS (foto real):
{
    id: 1,
    src: 'img/nuestra-primera-cita.jpg',
    caption: 'El día que todo comenzó ❤',
    esPlaceholder: false   // ← Muestra la foto real
}
```

### Formatos soportados
- `.jpg` / `.jpeg`
- `.png`
- `.webp` (recomendado para mejor rendimiento)

### Recomendaciones
- Usa imágenes de buena calidad pero no demasiado pesadas (máx ~2MB cada una)
- Las fotos verticales (portrait) se ven mejor en la galería
- Puedes agregar más de 8 fotos: solo agrega más entradas al array en `dataModel.js`
