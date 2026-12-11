### Description

Drops `_Count` instances of `_ItemTemplate` from `_Character`.

### Full Definitions

`call TemplateDropFromCharacter((ITEMROOT)_ItemTemplate, (CHARACTER)_Character, (INTEGER)_Count)`

### Example(s)

```
PROC
PROC_Thieflings_KidShakeLootDrop((CHARACTER)_Player)
AND
Random(9,_Random)
THEN
TemplateAddTo(_LOOT_Gold,_Pickpocket,_Random,0);
TemplateDropFromCharacter(_LOOT_Gold, _Pickpocket, _Random);
ClearFlag(_Event_DropPickpocketLoot, _Pickpocket);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateDropFromCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateDropFromCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateDropFromCharacter)
