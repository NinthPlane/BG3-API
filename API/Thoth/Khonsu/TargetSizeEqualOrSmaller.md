### Full Definitions

`khonsu function TargetSizeEqualOrSmaller(size)`

```lua
function TargetSizeEqualOrSmaller(size)
    return ConditionResult(context.Target.Size ~= Size.None and context.Target.Size.value <= size.value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
