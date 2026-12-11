### Full Definitions

`khonsu function HasSavingThrowWithAbility(ability)`

```lua
function HasSavingThrowWithAbility(ability)
    return ConditionResult(context.HitDescription.SaveAbility == ability)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
