### Full Definitions

`khonsu function TwinnedTargetSpellCheckReaper()`

```lua
function TwinnedTargetSpellCheckReaper()
    return TwinnedTargetSpellCheck() & ~SpellId('Target_TollTheDead') & ~SpellId('Target_ChillTouch')
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
