### Full Definitions

`khonsu function HasMarkingStatusCondition()`

```lua
function HasMarkingStatusCondition()
    return (HasHexStatus() | HasAnyStatus({'HUNTERS_MARK','TRUE_STRIKE','FAERIE_FIRE','GUIDING_BOLT'}, {}, {},context.Target,context.Source))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
