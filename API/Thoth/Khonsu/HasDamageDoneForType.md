### Full Definitions

`khonsu function HasDamageDoneForType(value)`

```lua
function HasDamageDoneForType(value)
    return ConditionResult(context.HitDescription.GetDamageDoneForType(value) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
