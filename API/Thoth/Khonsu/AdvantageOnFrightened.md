### Full Definitions

`khonsu function AdvantageOnFrightened(source, target)`

```lua
function AdvantageOnFrightened(source, target)
    source = source or context.Source
    target = target or context.Target

    return Tagged('FRIGHTENED_ADV', target)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
