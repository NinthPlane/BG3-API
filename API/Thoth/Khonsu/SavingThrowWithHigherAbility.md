### Full Definitions

`khonsu function SavingThrowWithHigherAbility(ability1, ability2, dc, entity)`

```lua
function SavingThrowWithHigherAbility(ability1, ability2, dc, entity)
    local target = target or context.Target

    if target.GetSavingThrow(ability1) >= target.GetSavingThrow(ability2) then
        return SavingThrow(ability1, dc)
    end
    return SavingThrow(ability2, dc)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
