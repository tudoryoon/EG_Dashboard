"""Exclude predecessor securities when a feed backfills a post-merger ticker."""

# Churchill Capital Corp XI traded before Agility Robotics began trading on Nasdaq.
# https://investors.agilityrobotics.com/news-releases/news-release-details/agility-becomes-first-us-publicly-listed-pure-play-humanoid
FIRST_TRADING_DATES = {"AGLT": "2026-11-05"}


def exclude_predecessor_prices(*frames):
    for ticker, start in FIRST_TRADING_DATES.items():
        for frame in frames:
            if ticker in frame.columns:
                frame.loc[frame.index < start, ticker] = float("nan")
