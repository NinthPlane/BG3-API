### Full Definitions

`khonsu function AdvantageOnRestrained(source, target)`

```lua
function AdvantageOnRestrained(source, target)
    source = source or context.Source
    target = target or context.Target

    return Tagged('RESTRAINED_ADV', target)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
