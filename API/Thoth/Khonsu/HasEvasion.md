### Full Definitions

`khonsu function HasEvasion()`

```lua
function HasEvasion()
    return (HasStatus('SHIELD_MASTER') & HasActionResource('ReactionActionPoint', 1, 0, false)) | HasPassive('Evasion')
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
