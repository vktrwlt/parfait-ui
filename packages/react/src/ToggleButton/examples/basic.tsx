/** Something that is on or off. The words stay the same, and the icon fills. */
import { IconStar } from "@parfait-ui/icons";
import { ToggleButton } from "@parfait-ui/react";

export function FavoriteButton(props: { isFavorite: boolean; onChange: (isFavorite: boolean) => void }) {
  return (
    <ToggleButton isSelected={props.isFavorite} onChange={props.onChange}>
      <IconStar />
      Favorite
    </ToggleButton>
  );
}
