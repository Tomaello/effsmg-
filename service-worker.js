const CACHE_NAME = "nexus-v1";

const FILES = [

    "./",
    "./index.html",
    "./login.html",
    "./servicos.html",
    "./detalhes.html",
    "./perfil.html",

    "./css/style.css",
    "./js/script.js",

    "./manifest.json",

    "./icons/icon-192.png",
    "./icons/icon-512.png"

];


self.addEventListener(
    "install",
    event => {

        event.waitUntil(

            caches.open(CACHE_NAME)
                .then(cache => {

                    return cache.addAll(FILES);

                })

        );

    }
);


self.addEventListener(
    "fetch",
    event => {

        event.respondWith(

            caches.match(event.request)
                .then(response => {

                    return response ||
                        fetch(event.request);

                })

        );

    }
);