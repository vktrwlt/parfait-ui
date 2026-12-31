#!/usr/bin/env bash
# Puts SOURCE in FOLDER of the branch gh-pages at REMOTE. Without a FOLDER it is the site itself, beside the previews (pr-…).
# Without a SOURCE the folder goes. The branch always has one commit, or each Storybook would stay in the project forever.
set -euo pipefail

if [[ -z "$FOLDER" && -z "$SOURCE" ]]; then echo "Say which folder to take away"; exit 1; fi
if [[ -n "$FOLDER" && ! "$FOLDER" =~ ^pr-[0-9]+$ ]]; then echo "A preview is in a folder such as pr-12, not $FOLDER"; exit 1; fi
if [[ -n "$SOURCE" && ! -f "$SOURCE/index.html" ]]; then echo "There is no Storybook in $SOURCE"; exit 1; fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
# Another pull request may push in between. Then this starts over from what that one left.
for try in 1 2 3 4 5; do
  site="$work/$try"
  old=$(git ls-remote "$REMOTE" refs/heads/gh-pages | cut -f1)
  if [[ -n "$old" ]]; then
    git clone --quiet --depth 1 --branch gh-pages "$REMOTE" "$site"
    git -C "$site" checkout --quiet --orphan new
  else
    git init --quiet -b new "$site"
  fi
  if [[ -n "$FOLDER" ]]; then
    rm -rf "${site:?}/$FOLDER"
  else
    find "$site" -mindepth 1 -maxdepth 1 ! -name .git ! -name 'pr-*' -exec rm -rf {} +
  fi
  if [[ -n "$SOURCE" ]]; then
    mkdir -p "$site/$FOLDER"
    cp -r "$SOURCE/." "$site/$FOLDER"
  fi
  # Or Pages leaves out files that start with "_".
  touch "$site/.nojekyll"
  git -C "$site" add --all
  git -C "$site" -c core.hooksPath=/dev/null -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
    commit --quiet -m "Storybook${FOLDER:+ of $FOLDER}"
  if git -C "$site" push --quiet --force-with-lease="gh-pages:$old" "$REMOTE" new:gh-pages; then exit 0; fi
  sleep $((RANDOM % 5 + try))
done
echo "Others kept changing gh-pages. Run this job again"
exit 1
