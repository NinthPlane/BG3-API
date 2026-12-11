### Description

Turns NPC `_TargetCharacter` into a player-controlled character. The character will be assigned to the same user as the one controlling `_OwnerCharacter`, and will appear in the portrait list after `_OwnerCharacter`.

If `_OwnerCharacter` is NULL\_00000000-0000-0000-0000-000000000000, the character will be assigned to the host user.

### Full Definitions

`call MakePlayer((CHARACTER)_TargetCharacter, (CHARACTER)_OwnerCharacter, (INTEGER)_CanBeReassigned)`

`call MakePlayer((CHARACTER)_TargetCharacter, (CHARACTER)_OwnerCharacter)`

`call MakePlayer((CHARACTER)_TargetCharacter)`

### See Also

- [MakeNPC](MakeNPC.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MakePlayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MakePlayer)
- [Source](https://docs.baldursgate3.game/index.php?title=MakePlayer)
