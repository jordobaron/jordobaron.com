version       = "0.1.0"
author        = "Jordan Baron"
description   = "My personal site"
license       = "MIT"

task dev, "Run the dev server with Tailwind watch":
  when defined(windows):
    exec "start /B tailwindcss -i ./assets/tailwind.css -o ./src/styles.css --watch && hunim server"
  else:
    exec "tailwindcss -i ./assets/tailwind.css -o ./src/styles.css --watch & hunim server"

import std/os

proc addHtmlExtensions(dir: string) =
  for file in listFiles(dir):
    if file.splitFile.ext == "":
      mvFile(file, file & ".html")
  for sub in listDirs(dir):
    addHtmlExtensions(sub)

task site, "Build the site for deployment":
  exec "tailwindcss -i ./assets/tailwind.css -o ./src/styles.css --minify"
  exec "hunim build"
  addHtmlExtensions("public")
