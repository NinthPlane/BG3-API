### Description

Callback to Story before Code processes a request to disarm a trap, when a `_Character` attempts to disarm an `_Item`.

Expects a `RequestProcessed(_Character,_RequestID,_Result)` reply with a matching `_RequestID` and `_Character`.

### Further Information

Generally already handled by the pipeline referenced in the example below.

### Full Definitions

`event RequestCanDisarmTrap((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_RequestID)`

### Example(s)

```
IF
RequestCanDisarmTrap(_Char,_Item,_RequestID)
THEN
PROC_BlockTrapDisarm(_Char,_Item);
PROC_ProcessDisarmTrap(_Char,_Item,_RequestID);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanDisarmTrap)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanDisarmTrap)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanDisarmTrap)
