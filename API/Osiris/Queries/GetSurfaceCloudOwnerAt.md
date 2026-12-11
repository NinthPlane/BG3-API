### Description

Returns the `_OwnerCharacter` of the surface in the cloud layer at the `_Target` location.

### Further Information

**Success/Failure**: Fails if the \_Target is outside the AIgrid.

`_OwnerCharacter`: The owner of the cloud-layer surface at the `_Target`'s position, if the surface has an owner who is a character. Null otherwise.

`_OwnerItem`: The owner of the cloud-layer surface at the `_Target`'s position, if the surface has an owner who is an item. Null otherwise.

### Full Definitions

`query GetSurfaceCloudOwnerAt((GUIDSTRING)_Target, [out](GUIDSTRING)_OwnerCharacter, [out](GUIDSTRING)_OwnerItem)`

### See Also

- [GetSurfaceCloudAt](GetSurfaceCloudAt.md)
- [GetSurfaceNameByTypeIndex](GetSurfaceNameByTypeIndex.md)
- [DrawSurfaceOnPath](DrawSurfaceOnPath.md)
- [GetSurfaceSize](GetSurfaceSize.md)
- [GetSurfaceTurns](GetSurfaceTurns.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetSurfaceCloudOwnerAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetSurfaceCloudOwnerAt)
- [Source](https://docs.baldursgate3.game/index.php?title=GetSurfaceCloudOwnerAt)
