### Full Definitions

`khonsu function HasAuraOfVitality()`

```lua
function HasAuraOfVitality()
    local result = HasStatus('AURA_OF_VITALITY',context.Target,context.Source) | HasStatus('AURA_OF_VITALITY_AURA',context.Target,context.Source)
    return ConditionResult(result.Result, {ConditionError("HasNotAuraOfVitality")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
