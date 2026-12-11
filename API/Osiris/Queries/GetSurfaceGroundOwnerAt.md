### Description

Returns the `_OwnerCharacter` of the surface in the ground layer at the `_Target` location.

### Further Information

**Success/Failure**: Fails if the \_Target is outside the AIgrid.

`_OwnerCharacter`: The owner of the ground-layer surface at the `_Target`'s position, if the surface has an owner who is a character. Null otherwise.

`_OwnerItem`: The owner of the ground-layer surface at the `_Target`'s position, if the surface has an owner who is an item. Null otherwise.

### Full Definitions

`query GetSurfaceGroundOwnerAt((GUIDSTRING)_Target, [out](CHARACTER)_OwnerCharacter, [out](ITEM)_OwnerItem)`

### See Also

- [GetSurfaceGroundAt](GetSurfaceGroundAt.md)
- [GetSurfaceNameByTypeIndex](GetSurfaceNameByTypeIndex.md)
- [DrawSurfaceOnPath](DrawSurfaceOnPath.md)
- [GetSurfaceSize](GetSurfaceSize.md)
- [GetSurfaceTurns](GetSurfaceTurns.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetSurfaceGroundOwnerAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetSurfaceGroundOwnerAt)
- [Source](https://docs.baldursgate3.game/index.php?title=GetSurfaceGroundOwnerAt)
