### Description

Return the current armor set for character `_Character`.

**Return Values:**

- `_ArmorSet` - the current armor set of character `_Character`. Possible values: `Normal, Vanity` (camp).

### Full Definitions

`query GetArmourSet((CHARACTER)_Character, [out](ARMOURSET)_ArmorSet)`

### Example(s)

```
//If player starts a dialog in camp during night mode and they manually swapped to armour, switch to vanity for the duration of the dialogue)
PROC
PROC_StartDialog_ChangeClothing((DIALOGRESOURCE)_Dialog,(INTEGER)_DialogInstance)
AND
DB_Camp_NightMode(1)
AND
DialogIsAutomated(_Dialog, 0)
AND
DB_DialogRequestCache_SpeakerList_Players(_Dialog,_DialogInstance,_Player,_)
AND
DB_PlayerInCamp((CHARACTER)_Player)
AND
NOT DB_Camp_TempVanityArmour(_Player,_)
AND
NOT QRY_CAMP_VanityArmour_BlockChangeForCharacter(_Player, _Dialog)
AND
QRY_GetArmourSet(_Player)
AND
DB_QRYRTN_GetArmourSet(ARMOURSET.Normal)
THEN
PROC_SetArmourSet(_Player,ARMOURSET.Vanity);
DB_Camp_TempVanityArmour(_Player,_DialogInstance);
```

### See Also

- [SetArmourSet](../Calls/SetArmourSet.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetArmourSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetArmourSet)
- [Source](https://docs.baldursgate3.game/index.php?title=GetArmourSet)
