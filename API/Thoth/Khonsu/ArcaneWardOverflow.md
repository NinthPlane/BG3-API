### Full Definitions

`khonsu function ArcaneWardOverflow(spellCast, entity)`

```lua
function ArcaneWardOverflow(spellCast, entity)
    local entity = entity or context.Target
    local AWDuration = GetStatusDuration('ARCANE_WARD', entity)
    if spellCast then
        return ConditionResult(AWDuration + context.HitDescription.SpellPowerLevel >= (2 * entity.GetClassLevel('Wizard')))
    end

    return ConditionResult(AWDuration + entity.GetClassLevel('Wizard') >= (2 * entity.GetClassLevel('Wizard')))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
