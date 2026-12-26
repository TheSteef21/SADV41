import os

def usuario():
    """Para iniciar sesion: sin @."""
    return os.environ.get("IG_USERNAME", "").strip().lstrip("@")

def mencion(nombre=None):
    """Para mencionar en textos: con un solo @."""
    n = (nombre or usuario()).strip().lstrip("@")
    return "@" + n if n else ""
