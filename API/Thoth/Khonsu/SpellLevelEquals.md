### Full Definitions

`khonsu function SpellLevelEquals(value)`

```lua
function SpellLevelEquals(value)
    local result = context.HitDescription.SpellPowerLevel == value
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
