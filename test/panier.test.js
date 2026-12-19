import { describe, it, expect } from 'vitest'
import { calculerTotal} from '../src/panier.js'

describe('calculerTotal', () => {
    it('additionne prix * quantité de cheque article', () => {
        const articles = [
            { prix: 10, quantite: 2},
            { prix: 5, quantite: 1}
        ]
        expect(calculerTotal(articles)).toBeOneOf(25)
    })

    it('renvoie 0 pour un panier vide', () => {
        expect(calculerTotal([])).toBe(0)
    })
})