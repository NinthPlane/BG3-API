### Description

Checks how good the AI estimates the weapon to be for the given character.

Paramaters:

- `_Weapon`: The weapon being checked.
- `_Character`: The character for whom the weapon is checked.
- `_Score`: The score of the weapon.

### Full Definitions

`query GetWeaponScoreForCharacter((ITEM)_Weapon, (CHARACTER)_Character, [out](REAL)_Score)`

### Example(s)

```
// Find best weapon for this NPC
PROC
PROC_LootDistribution_SelectBestWeaponForNPC((STRING)_Pool,(CHARACTER)_NPC)
AND
DB_LootDistribution_ActiveContainer(_Pool,_StashContainer)
AND
DB_LootDistribution_InPoolStash(_Pool,_StashContainer,_Item)
AND
IsWeapon(_Item,1)
AND
GetWeaponScoreForCharacter(_Item,_NPC,_NewScore)
AND
DB_LootDistribution_BestWeapon(_CurrentWeapon,_PoolOrEmpty,_CurrentScore)
AND
_NewScore > _CurrentScore
THEN
NOT DB_LootDistribution_BestWeapon(_CurrentWeapon,_PoolOrEmpty,_CurrentScore);
DB_LootDistribution_BestWeapon(_Item,_Pool,_NewScore);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetWeaponScoreForCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetWeaponScoreForCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=GetWeaponScoreForCharacter)
