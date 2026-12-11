### Description

Returns the inventory/container that holds `_Object` in `_TopLevelInventoryHolder`.

### Full Definitions

`query GetInventoryOwner((GUIDSTRING)_Object, [out](GUIDSTRING)_TopLevelInventoryHolder)`

### Example(s)

```
IF
DB_GlobalFlag((FLAG)_Event_SendThrumboTorsoToChest)
AND
GetInventoryOwner(_Thrumbo,_Owner)
THEN
MagicPocketsDrop((CHARACTER)_Owner,_Thrumbo);
PROC_PhilgravesMansion_SendJarToBasement((ITEM)_CarrionJar_Heart);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetInventoryOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetInventoryOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=GetInventoryOwner)
