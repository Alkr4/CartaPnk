-- Un restaurante oculto no aparece en el sitio público (su página responde 404) hasta que el dueño lo vuelva a mostrar.
ALTER TABLE restaurantes ADD COLUMN oculto boolean NOT NULL DEFAULT false;
