from datetime import datetime, timedelta

from croniter import croniter


def should_be_active(cron: str) -> bool:
    now = datetime.now()
    prev_run = croniter(cron, now).get_prev(datetime)
    return prev_run + timedelta(hours=1) > now
