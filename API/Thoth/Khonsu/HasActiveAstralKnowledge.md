### Full Definitions

`khonsu function HasActiveAstralKnowledge(entity)`

```lua
function HasActiveAstralKnowledge(entity)
    local entity = entity or context.Source
    local result = HasStatus('ASTRAL_KNOWLEDGE_STRENGTH', entity) | HasStatus('ASTRAL_KNOWLEDGE_DEXTERITY', entity) | HasStatus('ASTRAL_KNOWLEDGE_INTELLIGENCE', entity) | HasStatus('ASTRAL_KNOWLEDGE_WISDOM', entity) | HasStatus('ASTRAL_KNOWLEDGE_CHARISMA', entity)
    return ConditionResult(result.Result, {ConditionError("UnavailableUntilRest")}, {ConditionError("UnavailableUntilRest")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
