def gelap(x):

    if x <= 10:
        return 1
    elif x < 20:
        return (20-x)/10
    else:
        return 0


def normal(x):

    if x <= 10:
        return 0
    elif x < 20:
        return (x-10)/10
    elif x <= 30:
        return 1
    elif x < 40:
        return (40-x)/10
    else:
        return 0


def terang(x):

    if x <= 30:
        return 0
    elif x < 40:
        return (x-30)/10
    else:
        return 1


def hitung_fuzzy(lux):

    return {
        "gelap": gelap(lux),
        "normal": normal(lux),
        "terang": terang(lux)
    }