### Full Definitions

`khonsu function ThrowOrFirstAttack()`

```lua
function ThrowOrFirstAttack()
    return ConditionResult(context.HitDescription.FirstAttack) | SpellTypeIs(SpellType.Throw) | SpellTypeIs(SpellType.Rush)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
