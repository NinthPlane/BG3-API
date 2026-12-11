### Full Definitions

`khonsu function AdvantageOnSlipping(source, target)`

```lua
function AdvantageOnSlipping(source, target)
    source = source or context.Source
    target = target or context.Target

    return Tagged('SLIPPING_ADV', target)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
