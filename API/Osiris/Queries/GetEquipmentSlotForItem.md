
### Full Definitions

`query GetEquipmentSlotForItem((ITEM)_Item, [out](EQUIPMENTSLOT)_PreferredSlot)`

### Example(s)

```
PROC
PROC_GLO_Tutorials_ProcessItemProficiencies((CHARACTER)_Player, (ITEM)_Item)
AND
GetEquipmentSlotForItem(_Item, _ItemSlot)
AND
DB_GLO_Tutorials_ArmorSlots(_ItemSlot)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, (UNIFIEDTUTORIAL)Armour_Proficiency_e974fec1-52af-41c7-8283-fd9610aedfdb);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act1_Tutorials_AfterTUT)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetEquipmentSlotForItem)
