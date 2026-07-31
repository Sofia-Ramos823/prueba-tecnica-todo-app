function FilterButtons({ filter, setFilter }) {

  const handleFilter = (value) => {
    console.log("Cambiando a:", value);
    setFilter(value);
  };

  return (
    <section className="filters">
      <button type="button" onClick={() => handleFilter("all")}>
        Todas
      </button>

      <button type="button" onClick={() => handleFilter("pending")}>
        Pendientes
      </button>

      <button type="button" onClick={() => handleFilter("completed")}>
        Completadas
      </button>
    </section>
  );
}

export default FilterButtons;