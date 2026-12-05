// 試験の登録。新しい試験を追加するときは exams にエントリを足し、
// data/<id>/glossary.js と data/<id>/questions.js を作って index.html で読み込む。
window.AWS_STUDY = {
  exams: {
    saa: {
      id: "saa",
      code: "SAA-C03",
      name: "Solutions Architect – Associate",
      level: "Associate",
      status: "active",
      questionsCount: 65,
      minutes: 130,
      passing: "720 / 1000",
      domains: [
        { id: 1, name: "セキュアなアーキテクチャの設計", weight: 30 },
        { id: 2, name: "弾力性に優れたアーキテクチャの設計", weight: 26 },
        { id: 3, name: "高性能なアーキテクチャの設計", weight: 24 },
        { id: 4, name: "コストを最適化したアーキテクチャの設計", weight: 20 },
      ],
      glossary: [],
      questions: [],
    },
  },
};
