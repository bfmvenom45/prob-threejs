# Тестовые 3D модели

Для тестирования GLTF загрузчика вы можете использовать бесплатные модели:

## Рекомендуемые источники моделей:

### 1. Официальные примеры glTF:
- [glTF Sample Models](https://github.com/KhronosGroup/glTF-Sample-Models) 
- Простые модели для тестирования:
  - `Duck/glTF/Duck.gltf` - простая утка
  - `Box/glTF/Box.gltf` - базовая коробка
  - `Avocado/glTF/Avocado.gltf` - авокадо с текстурами

### 2. Sketchfab (бесплатные модели):
- [Sketchfab Free Models](https://sketchfab.com/3d-models?features=downloadable&sort_by=-likeCount&cursor=cD0yNDI%3D)
- Фильтр: CC0 или Creative Commons

### 3. Poly Pizza:
- [Poly Pizza](https://poly.pizza/) - простые low-poly модели

## Как использовать:

1. Скачайте `.glb` или `.gltf` файл
2. Поместите в папку `public/models/`
3. В интерфейсе приложения выберите "GLTF Модели"
4. Введите путь: `/models/название_файла.glb`

## Пример быстрого тестирования:

Скачайте любую из этих моделей и поместите в `public/models/`:
- [Duck.glb](https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb)
- [Box.glb](https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/glTF-Binary/Box.glb)

Затем используйте путь `/models/Duck.glb` или `/models/Box.glb` в приложении.
