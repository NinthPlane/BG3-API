### Description

This call will Respec the character, allowing players to build the character from scratch.

### Further Information

After using this call on a character, a “Level up” button will appear under the character’s portrait to start levelling up from scratch.

Use only on companions; it is not meant to be used on NPCs or Followers.

**Note**: this call can break the character’s portrait if the level you’re using doesn’t have the proper setup to create the character’s portraits.

### Full Definitions

`call RequestRespec((GUIDSTRING)_Target)`

### Example(s)

```
IF
TextEvent("Respec")
AND
GetHostCharacter(_MainCharacter)
THEN
RequestRespec(_MainCharacter);
```

### See Also

- [RespecCompleted](../Events/RespecCompleted.md)
- [RespecCancelled](../Events/RespecCancelled.md)
- [StartRespecRestore](StartRespecRestore.md)
- [StartRespecToSubclass](StartRespecToSubclass.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestRespec)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestRespec)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestRespec)
