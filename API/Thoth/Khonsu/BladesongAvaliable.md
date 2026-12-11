### Full Definitions

`khonsu function BladesongAvaliable()`

```lua
function BladesongAvaliable()
    local hasbladesong = HasStatus('BLADESONG')
    if hasbladesong.Result then 
        return ~hasbladesong
    end
    local hasbladesongweapon = IsWeaponOfProficiencyGroup('Daggers|Sickles|Shortswords|Rapiers|Scimitars|Longswords', GetItemInEquipmentSlot(EquipmentSlot.MeleeMainHand))
    local hasarmor = HasHeavyArmor(context.Source) | HasMediumArmor(context.Source) 
    local hasshield = HasShieldEquipped(context.Source)
    
    local count = 0
    if not hasbladesongweapon.Result then count = count + 1 end
    if hasarmor.Result then count = count + 1 end
    if hasshield.Result then count = count + 1 end

    if count >= 2 then
        return ConditionResult(false, {ConditionError("HasMultipleBladeSongIssues")})
    end

    if not hasbladesongweapon.Result then
        return ConditionResult(false, {ConditionError("HasNotBladesongWeapon")}) 
    end
    
    if hasarmor.Result then 
        return ConditionResult(false, {ConditionError("HasNotBladesongArmor")})
    end 

    return ~hasshield
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
