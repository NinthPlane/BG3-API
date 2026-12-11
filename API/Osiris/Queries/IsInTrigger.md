### Description

Returns whether `_Object` is inside `_Trigger`. It does not require that `_Trigger` has been registered for `_Object`. `_Object` can be a character, item, or another object such as a trigger or spline.

In the non-character/item case, it will check whether the center/"position" (as shown in the editor) of this other object is in the trigger (it will not check whether an entire box trigger is inside the boundaries in another box trigger).

If `_Object` is an item and it is currently inside a container or a character's inventory, the query will check whether the outermost container/character is inside `_Trigger`.

### Full Definitions

`query IsInTrigger((GUIDSTRING)_Object, (TRIGGER)_Trigger, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DB_InRegion(_DrowCommander, _DrowEscapeArea)
AND
NOT DB_Is_InCombat(_DrowCommander, _)
AND
DB_Players(_Player)
AND
NOT DB_Is_InCombat(_Player, _)
AND
CharacterGetOwner(_DrowCommander, _Player)
AND
IsInTrigger(_DrowCommander, _Haven_SUB, 0)
THEN
PROC_MOO_MintharaFate_StartEscapeDialog(_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInTrigger)
