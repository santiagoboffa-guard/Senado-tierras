# La tierra no está en venta

Campaña Next.js para escribirle a senadores contra la Ley de Inviolabilidad de la Propiedad Privada.

## Desarrollo

```bash
npm install
npm run dev
```

## Actualizar votos (sin backend)

La fuente editable es el Excel. El sitio lee `src/data/senadores.json`.

1. En Excel, editá provincia / nombre / email / voto
2. **Archivo → Guardar como → CSV UTF-8** (o “CSV delimitado por comas”)
3. Reemplazá `src/data/senadores.csv` con ese archivo
4. Corré:

```bash
npm run sync-senadores
```

Eso regenera `senadores.json`. Después commit + deploy (o `npm run dev` para verlo local).

Votos válidos: `A favor`, `En contra`, `Indeciso` (mayúsculas flexibles).

## Deploy (Vercel)

Conectá el repo en [Vercel](https://vercel.com) o:

```bash
npx vercel
```

No hace falta configurar variables de entorno.

## Foto interactiva del Senado

1. Guardá la imagen en `public/senado.jpg`
2. Poné `SENADO_IMAGE_READY = true` en `src/data/senadoHotspots.ts`
3. Completá `senadoHotspots` con coordenadas en % (`viewBox` 0–100)
