### Full Definitions

`khonsu function ElementalAffinityCheck(entity)`

```lua
function ElementalAffinityCheck(entity)
    local entity = entity or context.Observer

    local noStatus = (~HasStatus('ELEMENTALAFFINITY_ACID',entity) & ~HasStatus('ELEMENTALAFFINITY_COLD',entity) & ~HasStatus('ELEMENTALAFFINITY_FIRE',entity) & ~HasStatus('ELEMENTALAFFINITY_LIGHTNING',entity) & ~HasStatus('ELEMENTALAFFINITY_POISON',entity)).Result
    local acid = (SpellDamageTypeIs(DamageType.Acid) & (HasPassive('DraconicAncestry_Black',entity) | HasPassive('DraconicAncestry_Copper',entity))).Result
    local cold = (SpellDamageTypeIs(DamageType.Cold) & (HasPassive('DraconicAncestry_Silver',entity) | HasPassive('DraconicAncestry_White',entity))).Result
    local fire = (SpellDamageTypeIs(DamageType.Fire) & (HasPassive('DraconicAncestry_Red',entity) | HasPassive('DraconicAncestry_Gold',entity) | HasPassive('DraconicAncestry_Brass',entity))).Result
    local lightning = (SpellDamageTypeIs(DamageType.Lightning) & (HasPassive('DraconicAncestry_Blue',entity) | HasPassive('DraconicAncestry_Bronze',entity))).Result
    local poison = (SpellDamageTypeIs(DamageType.Poison) & HasPassive('DraconicAncestry_Green',entity)).Result

    if (acid or cold or fire or lightning or poison) and noStatus then
        return ConditionResult(true)
    end

    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
