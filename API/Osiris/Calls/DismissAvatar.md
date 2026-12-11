### Description

- If `_Bool` = 1 the call dismisses the `_AvatarEntity` from the party and puts it away for later retrieval.
- If `_Bool` = 0, un-dismisses the avatar and returns it back into the game.

### Further Information

- Avatars are player characters that went through character creation. Their character portrait has a little crown symbol to indicate this. In single player you start the game with only one avatar but in multiplayer it is possible to have more than one avatar in the party.
- When a player leaves the game their avatars are automatically re-assigned to the host of the game. However, this call allows to dismiss these avatars and put them away, freeing a spot in the party.
- In BG3 the Wardrobe was used as a container for all dismissed avatars. Removing a character from such container automatically puts it back into the game by Code, without a need of calling `DismissAvatar` with `_Bool` = 0. Whenever a new player joins the game and there’s an avatar stored in the container, they automatically get one assigned from it.
- Note that the [SetBlockDismiss](SetBlockDismiss.md) call doesn’t work on avatars and will not affect `DismissAvatar`.

### Full Definitions

`call DismissAvatar((GUIDSTRING)_AvatarEntity, (INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_GLO_PartyMembers_DismissAvatar((CHARACTER)_Member)
AND
DB_Dead(_Member)
AND
GetPosition(_Member,_X,_Y,_Z)
THEN
PlayEffectAtPosition((EFFECTRESOURCE)_VFX_Item_CharacterToInventory,_X,_Y,_Z);
DismissAvatar(_Member,1);
```

### See Also

- [SetBlockDismiss](SetBlockDismiss.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DismissAvatar)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DismissAvatar)
- [Source](https://docs.baldursgate3.game/index.php?title=DismissAvatar)
