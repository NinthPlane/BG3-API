### Description

Returns the name of the Stat assigned to supplied entity.

### Further Information

Returns empty string if the object has no stat set to it. Thus the query is suitable as a rule filter by supplying specific stats string value(s).

Stats value of an item can set and found in the Siderbar when the item is selected in the Glasses editor.

### Full Definitions

`query GetStatString((GUIDSTRING)_Object, [out](STRING)_Statname)`

### Example(s)

```
(INIT)
DB_GoblinHuntPoison_PoisonFlags("OBJ_Potion_Poison_A",(FLAG)_BeerPoisoned_BasicPoison);
DB_GoblinHuntPoison_PoisonFlags("OBJ_BasicPoison",(FLAG)_BeerPoisoned_BasicPoison);
DB_GoblinHuntPoison_PoisonFlags("OBJ_WyvernPoison",(FLAG)_BeerPoisoned_BasicPoison);
(KB)
IF
RequestCanCombine(_Player,_BeerSkullTub,_Poison,_,_,_,_RequestID)
AND
GetStatString(_Poison, _Stats)
AND
DB_GoblinHuntPoison_PoisonFlags(_Stats,(FLAG)_Flag)
THEN
DB_GoblinToast_CombineCachedFlag(_Flag);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetStatString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetStatString)
- [Source](https://docs.baldursgate3.game/index.php?title=GetStatString)
