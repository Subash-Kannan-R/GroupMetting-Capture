const formatDoc = (doc) => {
  if (!doc) return null;

  const obj = doc.toObject ? doc.toObject() : { ...doc };
  const { _id, __v, password, ...rest } = obj;

  return {
    id: _id?.toString(),
    ...rest,
  };
};

const formatDocs = (docs) => docs.map(formatDoc);

module.exports = { formatDoc, formatDocs };
