# RAG Architecture

1. **Document Ingestion**: Validates PDF/DOCX/TXT (max 10MB), extracts & cleans text, chunks into ~900-char segments with 150-char overlap, generates Gemini embeddings, and stores vectors in `document_chunks`.
2. **Permission-Aware Retrieval**: `match_document_chunks()` SQL function filters chunks by `documents.access_classification` and `document_permissions` (role/department) before returning context.
3. **Grounded Generation**: Gemini generates answers strictly from authorized context, cites document titles & page numbers, and treats retrieved text as untrusted data.
