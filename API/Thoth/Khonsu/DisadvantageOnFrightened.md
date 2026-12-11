### Full Definitions

`khonsu function DisadvantageOnFrightened(source, target)`

```lua
function DisadvantageOnFrightened(source, target)
    source = source or context.Source
    target = target or context.Target

    return Tagged('FRIGHTENED_DISADV', target) | HasPassive('MAG_FrightenedDisadvantage_Passive', source)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
