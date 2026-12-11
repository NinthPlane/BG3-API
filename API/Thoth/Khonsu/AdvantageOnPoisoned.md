### Full Definitions

`khonsu function AdvantageOnPoisoned(source, target)`

```lua
function AdvantageOnPoisoned(source, target)
    source = source or context.Source
    target = target or context.Target

    return Tagged('POISONED_ADV', target)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
