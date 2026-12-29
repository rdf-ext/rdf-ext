import { doesNotThrow, strictEqual } from 'assert'
import { describe, it } from 'mocha'
import rdf from '../index.js'

describe('rdf-ext', () => {
  describe('DataModelFactory', () => {
    it('should implement the DataModelFactory interface', () => {
      strictEqual(typeof rdf.blankNode, 'function')
      strictEqual(typeof rdf.defaultGraph, 'function')
      strictEqual(typeof rdf.fromQuad, 'function')
      strictEqual(typeof rdf.fromTerm, 'function')
      strictEqual(typeof rdf.literal, 'function')
      strictEqual(typeof rdf.namedNode, 'function')
      strictEqual(typeof rdf.quad, 'function')
      strictEqual(typeof rdf.variable, 'function')
    })
  })

  describe('DatasetFactory', () => {
    it('should implement the DatasetFactory interface', () => {
      strictEqual(typeof rdf.dataset, 'function')
    })
  })

  describe('DatatypesFactory', () => {
    it('should implement the DatatypesFactory interface', () => {
      strictEqual(rdf.literals.toValue(rdf.literals.fromValue(42)), 42)
    })

    it('should use the data factory for literals created from values', () => {
      strictEqual(rdf.literals.fromValue(42).toString(), '42')
      strictEqual(typeof rdf.literals.fromValue(42).toCanonical, 'function')
    })

    it('should keep the literals feature in a cloned environment', () => {
      const clone = rdf.clone()

      strictEqual(clone.literals === rdf.literals, false)
      strictEqual(clone.literals.fromValue(true).value, 'true')
    })
  })

  describe('FetchFactory', () => {
    it('should implement the FetchFactory interface', () => {
      strictEqual(typeof rdf.fetch, 'function')
    })
  })

  describe('FormatsFactory', () => {
    it('should implement the FormatsFactory interface', () => {
      strictEqual(typeof rdf.formats, 'object')
    })
  })

  describe('GrapoiFactory', () => {
    it('should implement the GrapoiFactory interface', () => {
      strictEqual(typeof rdf.grapoi, 'function')
    })

    it('should convert JavaScript values to literals in grapoi', () => {
      const ptr = rdf.grapoi({ dataset: rdf.dataset(), term: rdf.blankNode() })

      ptr.addOut(rdf.namedNode('http://example.org/predicate'), 42)

      strictEqual([...ptr.dataset][0].object.equals(rdf.literals.fromValue(42)), true)
    })
  })

  describe('IoFactory', () => {
    it('should implement the IoFactory interface', () => {
      strictEqual(typeof rdf.io.dataset, 'object')
      strictEqual(typeof rdf.io.dataset.fromText, 'function')
      strictEqual(typeof rdf.io.dataset.fromURL, 'function')
      strictEqual(typeof rdf.io.dataset.toText, 'function')
      strictEqual(typeof rdf.io.dataset.toURL, 'function')
      strictEqual(typeof rdf.io.stream, 'object')
      strictEqual(typeof rdf.io.stream.fromText, 'function')
      strictEqual(typeof rdf.io.stream.fromURL, 'function')
      strictEqual(typeof rdf.io.stream.toText, 'function')
      strictEqual(typeof rdf.io.stream.toURL, 'function')
    })
  })

  describe('NamespaceFactory', () => {
    it('should implement the NamespaceFactory interface', () => {
      strictEqual(typeof rdf.namespace, 'function')
    })
  })

  describe('PrefixMapFactory', () => {
    it('should implement the PrefixMapFactory interface', () => {
      strictEqual(typeof rdf.prefixes, 'object')
      strictEqual(typeof rdf.prefixMap, 'function')
    })
  })

  describe('ScoreFactory', () => {
    it('should implement the ScoreFactory interface', () => {
      strictEqual(typeof rdf.score, 'object')
      strictEqual(typeof rdf.score.sort, 'function')
    })
  })

  describe('TermMapFactory', () => {
    it('should implement the TermMapFactory interface', () => {
      strictEqual(typeof rdf.termMap, 'function')
    })
  })

  describe('TermSetFactory', () => {
    it('should implement the TermSetFactory interface', () => {
      strictEqual(typeof rdf.termSet, 'function')
    })
  })

  describe('TraverserFactory', () => {
    it('should implement the TraverserFactory interface', () => {
      strictEqual(typeof rdf.traverser, 'function')
    })
  })

  describe('Environment', () => {
    it('should bind the factory methods', () => {
      const { blankNode } = rdf

      doesNotThrow(() => {
        blankNode()
      })
    })
  })
})
