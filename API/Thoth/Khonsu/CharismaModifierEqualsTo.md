### Full Definitions

`khonsu function CharismaModifierEqualsTo(value, entity)`

```lua
function CharismaModifierEqualsTo(value, entity)
    entity = entity or context.Source
    return GetModifier(entity.Charisma) == value
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
