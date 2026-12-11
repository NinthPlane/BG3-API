### Full Definitions

`khonsu function AdvantageOnCharmPerson(source, target)`

```lua
function AdvantageOnCharmPerson(source, target)
    source = source or context.Source
    target = target or context.Target

    return AdvantageOnCharmed(target) | Enemy(target,source)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
