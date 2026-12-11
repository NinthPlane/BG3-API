### Full Definitions

`khonsu function CanEnlarge()`

```lua
function CanEnlarge()
    return Character()
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)

`khonsu function CanEnlarge(entity)`

```lua
function CanEnlarge(entity)
    entity = entity or context.Source
    return ~HasStatus('RAGE_GIANT',entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
