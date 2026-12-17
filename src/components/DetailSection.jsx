/* eslint-disable react/prop-types */
export const DetailSection = ({ title, children }) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {children}
    </section>
  );
};
