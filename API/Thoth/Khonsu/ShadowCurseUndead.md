### Full Definitions

`khonsu function ShadowCurseUndead()`

```lua
function ShadowCurseUndead()
    return ~HasSpellFlag(SpellFlags.Attack) & ~HasSpellFlag(SpellFlags.IsSwarmAttack) & ~SpellId('Projectile_Jump') & ~SpellId('Shout_Dash') & ~SpellId('Shout_Dash_NPC') & ~SpellId('Shout_Dash_CunningAction') & ~SpellId('Shout_Dash_HookHorror') & ~SpellId('Shout_Dash_StepOfTheWind') & ~SpellId('Shout_Dash_BonusAction_NPC')
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
