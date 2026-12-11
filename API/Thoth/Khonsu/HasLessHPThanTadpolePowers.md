### Full Definitions

`khonsu function HasLessHPThanTadpolePowers(target, source)`

```lua
function HasLessHPThanTadpolePowers(target, source)
    local target = target or context.Target
    local source = source or context.Source
    local value = GetTadpolePowersNumber(source)
    if value < 2 then
        value = 2
    end

    return ConditionResult(target.HP < value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
