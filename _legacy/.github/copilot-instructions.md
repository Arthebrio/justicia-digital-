cat << 'EOF' > .github/copilot-instructions.md
# Reglas de Migración a React — LEXIA_mx (Justicia Digital)

- **Stack estricto:** React + Vite en JavaScript puro (sin TypeScript), `three` y `lucide-react`. No instales librerías adicionales sin autorización.
- **Estética ("Menos es más"):** Conserva el fondo oscuro profundo (`#04040f` / `#1A2E3F`) con acentos dorados (`#ffcc66`), tipografía limpia e iconografía geométrica o de nodos/circuitos (nunca balanzas ni mazos).
- **Mobile-First:** Asegura diseño responsivo sin desbordamientos horizontales.
- **Control de Git:** Nunca ejecutes comandos de `git` (`commit`, `push`, `reset`, `checkout`).
EOF